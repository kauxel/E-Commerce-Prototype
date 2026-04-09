import { ApiUrl } from "../api_endpoints"

export interface ISearchProduct {
  keyword?: string
  category?: string
  priceRange?: {
    min: number
    max: number
  }
}

export const searchProductRequest = async (data: ISearchProduct) => {
  const response = await ApiUrl.post('/product/search', data)
  return response.data
}