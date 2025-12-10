export interface BulkDownloadRepositoryInterface {
  getExistingData(serviec: string, type: string): Promise<string>;
}
