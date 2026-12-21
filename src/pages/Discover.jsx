import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useItems } from '../hooks/useItems'
import { useReports } from '../context/ReportsContext'

function Discover() {
  const { items, loading, error } = useItems()
  const { reports } = useReports()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')

  const allItems = [
    ...items,
    ...reports.map((report) => ({
      id: report.id,
      title: report.name,
      description: report.description,
      category: report.category,
      location: report.location,
      type: report.type,
      date: report.date,
    })),
  ]

  const filteredItems = allItems.filter((item) => {
    const matchesSearch = item.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase())

    const matchesCategory =
      selectedCategory === 'All' || item.category === selectedCategory

    return matchesSearch && matchesCategory
  })

  if (loading) {
    return <main><p>Loading items...</p></main>
  }

  if (error) {
    return <main><p role="alert">{error}</p></main>
  }

  return (
    <main>
      <h1>Discover Lost &amp; Found Items</h1>
      <p><Link to="/my-reports">My Reports</Link></p>

      <label>
        Search reports
        <input
          type="search"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          placeholder="Search by item name"
        />
      </label>

      <label>
        Category
        <select
          value={selectedCategory}
          onChange={(event) => setSelectedCategory(event.target.value)}
        >
          <option value="All">All categories</option>
          <option value="Electronics">Electronics</option>
          <option value="Bags">Bags</option>
          <option value="Keys">Keys</option>
          <option value="Documents">Documents</option>
          <option value="Other">Other</option>
        </select>
      </label>

      {filteredItems.length === 0 ? (
        <p>No reports match your search.</p>
      ) : (
        filteredItems.map((item) => (
          <article key={item.id}>
            <h2>{item.title}</h2>
            <p>{item.description}</p>
            <p>Category: {item.category}</p>

            {item.type && <p>Type: {item.type}</p>}
            {item.location && <p>Location: {item.location}</p>}
            {item.date && <p>Date: {item.date}</p>}

            {reports.some((report) => report.id === item.id) && (
              <Link to={`/items/${item.id}`}>View details and claim</Link>
            )}
          </article>
        ))
      )}
    </main>
  )
}

export default Discover