export class CreateUserDto {
  profilePicture: string;
  password(password: any, salt: string) {
    throw new Error('Method not implemented.');
  }
    name: string;
    email: string;
  username: StrictCondition<ApplyBasicQueryCasting<string>> | undefined;
}