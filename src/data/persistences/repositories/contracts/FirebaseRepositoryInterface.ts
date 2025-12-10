export interface FirebaseRepositoryInterface {
  getTokenFirebase(): Promise<string>;
  deleteTokenFirebase(): Promise<string>;
}
