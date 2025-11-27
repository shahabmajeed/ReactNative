import 'react-native-url-polyfill/auto';
import { Client, Account, Avatars, Databases } from 'react-native-appwrite';

export const client = new Client()
  .setEndpoint('https://nyc.cloud.appwrite.io/v1')
  .setProject('6924758d003e76b6f58a');

export const account = new Account(client);
export const avatars = new Avatars(client);
export const database = new Databases(client);
