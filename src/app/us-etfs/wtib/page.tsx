import ArchivedWtibPage, { archivedWtibMetadata } from '@/components/ArchivedWtibPage'

export const metadata = archivedWtibMetadata('us')

export default function WtibArchivePage() {
  return <ArchivedWtibPage hubBase="/us-etfs" />
}
