import { Route, Routes } from 'react-router-dom'
import AppLayout from './layouts/AppLayout.jsx'
import HomePage from './pages/HomePage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import ErrorBoundary from './components/ErrorBoundary.jsx'

function App() {
	return (
		<ErrorBoundary>
			<Routes>
				<Route path="/" element={<LoginPage />} />
				<Route path="/login" element={<LoginPage />} />
				<Route element={<AppLayout />}>
					<Route path="/home" element={<HomePage />} />
				</Route>
			</Routes>
		</ErrorBoundary>
	)
}

export default App