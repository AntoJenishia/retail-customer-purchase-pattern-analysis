const stapleBundles = [
  ['Bread', 'Butter', 'Jam'],
  ['Coffee', 'Milk', 'Sugar'],
  ['Tea', 'Biscuits', 'Honey'],
  ['Pasta', 'Tomato Sauce', 'Parmesan'],
  ['Eggs', 'Bacon', 'Bread'],
]

const products = [
  'Bread', 'Butter', 'Jam', 'Coffee', 'Milk', 'Sugar', 'Tea', 'Biscuits', 'Honey',
  'Pasta', 'Tomato Sauce', 'Parmesan', 'Eggs', 'Bacon', 'Orange Juice', 'Cereal',
  'Yogurt', 'Bananas', 'Apples', 'Rice', 'Chicken', 'Olive Oil', 'Salt', 'Pepper',
]

export function generateDemoCsv(rows = 500): string {
  const header =
    'InvoiceNo,StockCode,Description,Quantity,InvoiceDate,UnitPrice,CustomerID,Country'
  const lines = [header]

  for (let idx = 0; idx < rows; idx += 1) {
    const invoiceNo = `INV-${10000 + Math.floor(idx / 3)}`
    const bundle = stapleBundles[idx % stapleBundles.length]
    const product =
      Math.random() > 0.65
        ? products[Math.floor(Math.random() * products.length)]
        : bundle[Math.floor(Math.random() * bundle.length)]
    const quantity = Math.ceil(Math.random() * 4)
    const date = new Date(2025, idx % 12, (idx % 28) + 1, (idx * 3) % 24)
    const price = (1 + Math.random() * 18).toFixed(2)
    const customerId = 12000 + (idx % 200)
    lines.push(
      `${invoiceNo},SC-${100 + (idx % 80)},${product},${quantity},${date.toISOString()},${price},${customerId},United Kingdom`,
    )
  }

  return lines.join('\n')
}
