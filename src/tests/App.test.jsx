import { render, screen } from '@testing-library/react'
import App from '../App'

describe('App component', () => {
    it('renders class input', () => {
        render(<App />);

        screen.debug();
    })
});