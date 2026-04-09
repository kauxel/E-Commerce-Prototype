import './App.css'
import { Provider } from 'react-redux'
import { store } from './services/redux/store'
import AppRoutes from './configs/app_routes'
import { ThemeProvider } from '@mui/material'
import theme from './theme/theme'

function App() {

  return (
    <Provider store={store}>
      <ThemeProvider theme={theme}>
      <AppRoutes/>
      </ThemeProvider>
    </Provider>
  )
}

export default App
