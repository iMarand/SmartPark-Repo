import { useState } from 'react';
import './App.css';
import Auth from './Auth/Auth';

function App() {
	const [count, setCount] = useState(0)

	return (
		<>
			<div className="bg-red-200">
				<Auth></Auth>
			</div>
		</>
	)
}

export default App;
