import ArchivedWtibPage, { archivedWtibMetadata } from '@/components/ArchivedWtibPage'

export const metadata = archivedWtibMetadata('ca')

export default function CaWtibArchivePage() {
  return <ArchivedWtibPage hubBase="/ca/us-etfs" />
}
