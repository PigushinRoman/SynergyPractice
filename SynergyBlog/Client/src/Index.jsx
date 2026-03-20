import { createRoot } from 'react-dom/client'
import Config from './config/Config.jsx'
import { Provider } from 'react-redux'
import { store } from './redux/store.js'

createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <Config />
  </Provider>
)
