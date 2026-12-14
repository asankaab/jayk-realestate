'use client'
import { useState, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import styles from './SearchBar.module.css'
import Button from './Button'
import { Search } from 'lucide-react'

export const SearchBar = () => {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [activeTab, setActiveTab] = useState('find')
  const [searchValue, setSearchValue] = useState('')
  const [bathrooms, setBathrooms] = useState('')
  const [bedrooms, setBedrooms] = useState('')
  const [area, setArea] = useState('')

  useEffect(() => {
    const q = searchParams.get('q')
    if (q) {
      setSearchValue(q)
    }
  }, [searchParams])

  const handleTabChange = (tab: string) => {
    setActiveTab(tab)
    if (tab !== 'find') {
      setSearchValue('')
    } else {
      const q = searchParams.get('q')
      if (q) setSearchValue(q)
    }
    setBathrooms('')
    setBedrooms('')
    setArea('')
  }

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchValue.trim()) {
      router.push(`/properties?q=${encodeURIComponent(searchValue.trim())}`)
    } else {
      router.push('/properties')
    }
  }

  return (
    <div className={styles.searchContainer}>
      <div className={styles.tabs}>
        <button
          type="button"
          className={`${styles.tab} ${activeTab === 'find' ? styles.active : ''}`}
          aria-pressed={activeTab === 'find'}
          onClick={() => handleTabChange('find')}
        >
          Find a Home
        </button>
        <button
          type="button"
          className={`${styles.tab} ${activeTab === 'value' ? styles.active : ''}`}
          aria-pressed={activeTab === 'value'}
          onClick={() => handleTabChange('value')}
        >
          Value Estimate
        </button>
      </div>
      <div className={styles.content}>
        {activeTab === 'find' ? (
          <form className={styles.searchBar} onSubmit={handleSearchSubmit}>
            <input
              type="text"
              aria-label="Search properties"
              placeholder="Search for properties..."
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
            />
            <button type="submit" aria-label="Search properties">
              <Search />
            </button>
          </form>
        ) : (
          <div className={styles.valueForm}>
            <input
              type="number"
              aria-label="Bathrooms"
              placeholder="Bathrooms"
              value={bathrooms}
              onChange={(e) => setBathrooms(e.target.value)}
            />
            <input
              type="number"
              aria-label="Bedrooms"
              placeholder="Bedrooms"
              value={bedrooms}
              onChange={(e) => setBedrooms(e.target.value)}
            />
            <input
              type="number"
              aria-label="Area in square feet"
              placeholder="Area (sqft)"
              value={area}
              onChange={(e) => setArea(e.target.value)}
            />
            <Button>Calculate</Button>
          </div>
        )}
      </div>
    </div>
  )
}
