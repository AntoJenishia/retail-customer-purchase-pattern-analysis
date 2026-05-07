import type { AssociationRule } from '../types'

const toKey = (items: string[]) => [...items].sort().join('||')

/**
 * Generate candidate itemsets of size k from frequent itemsets of size k-1.
 * Only joins itemsets that share k-2 elements.
 */
function generateCandidates(frequentItemsets: string[][], k: number): string[][] {
  const candidates: string[][] = []
  for (let i = 0; i < frequentItemsets.length; i++) {
    for (let j = i + 1; j < frequentItemsets.length; j++) {
      const s1 = frequentItemsets[i]
      const s2 = frequentItemsets[j]

      // Check if they share the first k-2 elements
      let canJoin = true
      for (let p = 0; p < k - 2; p++) {
        if (s1[p] !== s2[p]) {
          canJoin = false
          break
        }
      }

      if (canJoin) {
        // Create candidate by joining
        const candidate = [...s1, s2[k - 2]].sort()
        candidates.push(candidate)
      }
    }
  }
  return candidates
}

export function runApriori(
  transactions: string[][],
  minSupport: number,
  minConfidence: number,
  minLift: number,
  onProgress?: (progress: number) => void,
): AssociationRule[] {
  const totalTransactions = transactions.length || 1
  const txSets = transactions.map((basket) => new Set(basket))
  const supports = new Map<string, number>()
  
  // 1. Find frequent itemsets of size 1
  const itemCounts = new Map<string, number>()
  transactions.forEach(basket => {
    basket.forEach(item => {
      itemCounts.set(item, (itemCounts.get(item) || 0) + 1)
    })
  })

  let currentFrequentItemsets: string[][] = []
  itemCounts.forEach((count, item) => {
    const support = count / totalTransactions
    if (support >= minSupport) {
      supports.set(toKey([item]), support)
      currentFrequentItemsets.push([item])
    }
  })
  currentFrequentItemsets.sort((a, b) => a[0].localeCompare(b[0]))

  let k = 2
  while (currentFrequentItemsets.length > 0 && k <= 3) { // Limiting to 3 for performance in browser
    if (onProgress) onProgress(k / 4)
    
    const candidates = generateCandidates(currentFrequentItemsets, k)
    const nextFrequentItemsets: string[][] = []

    candidates.forEach(candidate => {
      const count = txSets.reduce(
        (sum, set) => (candidate.every((item) => set.has(item)) ? sum + 1 : sum),
        0,
      )
      const support = count / totalTransactions
      if (support >= minSupport) {
        supports.set(toKey(candidate), support)
        nextFrequentItemsets.push(candidate)
      }
    })

    currentFrequentItemsets = nextFrequentItemsets
    k++
  }

  // 2. Generate association rules
  const rules: AssociationRule[] = []
  supports.forEach((support, key) => {
    const itemset = key.split('||')
    if (itemset.length < 2) return

    // For an itemset, generate all possible rules A -> B
    // Simplified: just A -> B where B is a single item, or full subsets
    // Here we use a general approach:
    const generateSubsets = (arr: string[]): string[][] => {
      const result: string[][] = [[]]
      for (const item of arr) {
        const len = result.length
        for (let i = 0; i < len; i++) {
          result.push([...result[i], item])
        }
      }
      return result.filter(s => s.length > 0 && s.length < arr.length)
    }

    const subsets = generateSubsets(itemset)
    subsets.forEach(antecedent => {
      const consequent = itemset.filter(item => !antecedent.includes(item))
      const anteSupport = supports.get(toKey(antecedent)) ?? 0
      const conSupport = supports.get(toKey(consequent)) ?? 0
      
      if (anteSupport > 0 && conSupport > 0) {
        const confidence = support / anteSupport
        const lift = confidence / conSupport
        
        if (confidence >= minConfidence && lift >= minLift) {
          rules.push({
            antecedent: [...antecedent].sort(),
            consequent: [...consequent].sort(),
            support,
            confidence,
            lift,
            count: Math.round(support * totalTransactions),
          })
        }
      }
    })
  })

  if (onProgress) onProgress(1)
  return rules.sort((a, b) => b.lift - a.lift)
}
