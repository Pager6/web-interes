import axios from 'axios'
import type { CryptoQuote } from '../models/crypto'

const CRYPTO_URL = 'https://api.coingecko.com/api/v3/simple/price'
const cryptoIds = ['bitcoin', 'ethereum', 'binancecoin']

export async function fetchCryptoQuotes(): Promise<CryptoQuote[]> {
  const response = await axios.get(CRYPTO_URL, {
    params: {
      ids: cryptoIds.join(','),
      vs_currencies: 'usd,rub',
      include_24hr_change: 'true'
    }
  })

  const payload = response.data
  const symbolsMap: Record<string, { symbol: string; label: string }> = {
    bitcoin: { symbol: 'BTC', label: 'Bitcoin' },
    ethereum: { symbol: 'ETH', label: 'Ethereum' },
    binancecoin: { symbol: 'BNB', label: 'BNB' }
  }

  return cryptoIds.map((id) => {
    const data = payload[id]
    return {
      id,
      symbol: symbolsMap[id].symbol,
      label: symbolsMap[id].label,
      rate_usd: data?.usd ?? 0,
      rate_rub: data?.rub ?? 0,
      change24h: data?.usd_24h_change ?? 0
    }
  })
}
