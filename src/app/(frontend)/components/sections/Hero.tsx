import { Building2, Home, LandPlot, Store } from 'lucide-react'
import { Body, Heading1, Small } from '../Text/Text'
import { SearchBar } from '../SearchBar'
import styles from './Hero.module.css'
import Button from '../Button'
import Image from 'next/image'

export const Hero = () => {
  return (
    <div className={styles.heroContainer + ' fluid-container'}>
      <Image
        src="/hero-background-optimized.webp"
        alt=""
        fill
        sizes="100vw"
        preload
        fetchPriority="high"
        className={styles.heroBackground}
      />
      <div className={styles.hero + ' wrapper'}>
        <div className={styles.leftColumn}>
          <Heading1>Unlock the door to your future.</Heading1>
          <Body className={styles.description}>
            We are a full-service real estate company, and we can help you find the perfect place to
            live.
          </Body>
          <div className={styles.buttons}>
            <Button href="properties" fill="filled" color="accent">
              Explore
            </Button>
            <Button href="/contact" fill="outlined" color="primary">
              Contact
            </Button>
          </div>
        </div>
        <div className={styles.rightColumn}>
          <div className={styles.propertyTypes}>
            <div className={styles.propertyTypeBoxes}>
              <div className={styles.propertyTypeBox}>
                <Home />
                <Small>Houses</Small>
              </div>
              <div className={styles.propertyTypeBox}>
                <LandPlot />
                <Small>Lands</Small>
              </div>
              <div className={styles.propertyTypeBox}>
                <Building2 />
                <Small>Offices</Small>
              </div>
              <div className={styles.propertyTypeBox}>
                <Store />
                <Small>Stores</Small>
              </div>
            </div>
          </div>
          <SearchBar />
        </div>
      </div>
    </div>
  )
}
