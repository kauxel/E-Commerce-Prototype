export const GetLocStorage = (key : string) => {
    const data = localStorage.getItem(key)
    return data? JSON.parse(data) : null
}

interface ISetStorage {
    key: string;
    value: any;
}

export const SetLocStorage = ({ key, value }  : ISetStorage) => {
    return localStorage.setItem(key, JSON.stringify(value))
    
}

export const ChangeLocStorage = ({ key, value }  : ISetStorage) => {
    const existingData = GetLocStorage(key)
    const updatedData = {
        ...existingData,
        value
    }
    return localStorage.setItem(key, JSON.stringify(updatedData))
}

export const GetToken = () => {
    return localStorage.getItem("Token")
}

export const SetToken = (value : string) => {
    return localStorage.setItem("Token", value)
}