import { get, post, remove } from './baseService';

export interface IStatsService {
    getItem<T>(key: string): Promise<T>;
    setItem<T>(key: string, item: T): Promise<void>;
    removeItem(key: string): Promise<void>;
}

class LocalStorageStatsService implements IStatsService {
    async getItem<T>(key: string): Promise<T> {
        const item = localStorage.getItem(key);
        if (item) {
            try {
                return JSON.parse(item) as T;
            } catch {
                return item as T;
            }
        }
        throw new Error(`Item with key ${key} is not found`);
    }
    async setItem<T>(key: string, item: T): Promise<void> {
        localStorage.setItem(key, typeof item === 'string' ? item : JSON.stringify(item));
    }
    async removeItem(key: string): Promise<void> {
        await Promise.resolve();
        localStorage.removeItem(key);
    }
}

class ApiStatsService implements IStatsService {
    async getItem<T>(key: string): Promise<T> {
        const result = await get('http://url');
        return result as T;
    }
    async setItem<T>(key: string, item: T): Promise<void> {
        await post('http://url', { key, item });
        throw new Error(`Item with key ${key} is not found`);
    }
    async removeItem(key: string): Promise<void> {
        await remove('http://url');
    }
}

export const getStatsService = (): IStatsService => {
    // swicth between services
    return new LocalStorageStatsService();
}

