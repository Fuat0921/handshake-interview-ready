import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import App from '../App';

describe('Handshake Interview Ready App', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('starts on Jobs page with prototype label and Google internship selected', () => {
    render(<App />);
    expect(screen.getByText('Prototype with made-up data')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1, name: /Software Engineering Intern, BS\/MS, Summer 2027/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Interview Ready' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Test My Skills' })).toBeInTheDocument();
  });

  it('filters jobs by search keyword and switches selected company', () => {
    render(<App />);
    const search = screen.getByLabelText('Search internships');
    fireEvent.change(search, { target: { value: 'Tesla' } });
    expect(screen.getByTestId('job-card-tesla')).toBeInTheDocument();
    expect(screen.queryByTestId('job-card-google')).not.toBeInTheDocument();

    fireEvent.click(screen.getByTestId('job-card-tesla'));
    expect(screen.getByRole('heading', { level: 1, name: /Embedded Software Intern — Vehicle Firmware/i })).toBeInTheDocument();
  });

  it('allows applying without completing any practice exercises (simulated)', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /^Apply$/i }));
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText(/never requires a passing practice score/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Submit Simulated Application/i }));
    expect(screen.getByText(/Simulated Application Submitted/i)).toBeInTheDocument();
  });

  it('shows Not assessed topics in Performance Report when no attempts exist', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /^Report$/i }));
    expect(screen.getByText(/Your results reflect your performance on these practice exercises/i)).toBeInTheDocument();
    expect(screen.getAllByText('Not assessed').length).toBeGreaterThanOrEqual(9);
  });
});
