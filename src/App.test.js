// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders TokenNFTSync title', () => {
    render(<App />);
    const titleElement = screen.getByText(/TokenNFTSync/i);
    expect(titleElement).toBeInTheDocument();
});
