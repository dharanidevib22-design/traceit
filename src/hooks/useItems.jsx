import { useEffect, useState } from 'react'

const sampleTitles = [
  'Black backpack found near the library',
  'Phone charger reported lost',
  'Set of keys found in the cafeteria',
  'Student ID card reported lost',
  'Blue water bottle found in the gym',
  'Wireless earbuds reported lost',
  'Notebook found in the computer lab',
  'Umbrella reported lost near the entrance',
  'Glasses found in the study hall',
  'Wallet reported lost on campus',
]

const categories = ['Electronics', 'Bags', 'Keys', 'Documents']

function useItems() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function fetchItems() {
      try {
        const response = await fetch(
          'https://jsonplaceholder.typicode.com/posts'
        )

        if (!response.ok) {
          throw new Error('Could not load sample items')
        }

        const data = await response.json()

        setItems(
          data.slice(0, sampleTitles.length).map((post, index) => ({
            id: post.id,
            title: sampleTitles[index],
            description: 'Sample report for the TraceIt demo.',
            category: categories[index % categories.length],
          }))
        )
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchItems()
  }, [])

  return { items, loading, error }
}

export default useItems
export { useItems }