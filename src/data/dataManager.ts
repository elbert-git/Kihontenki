import type { UserData } from "./schemas";

function createDefaultData() {
  return { decks: [] };
}

export default class DataManager {
  static instance: DataManager | undefined;
  localKey = "flippy";
  cache: UserData = createDefaultData();
  constructor() {
    // singleton
    if (DataManager.instance) {
      return DataManager.instance;
    }
    DataManager.instance = this;
    // load data or init data
    const rawLoad = localStorage.getItem(this.localKey);
    if (rawLoad) {
      this.cache = JSON.parse(rawLoad) as UserData;
    } else {
      this.saveToLocal();
    }
  }
  saveToLocal() {
    localStorage.setItem(this.localKey, JSON.stringify(this.cache));
  }
}
