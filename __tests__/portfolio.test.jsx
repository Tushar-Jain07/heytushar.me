import '@testing-library/jest-dom';
import { render, screen, fireEvent } from '@testing-library/react';
import Portfolio from '../src/components/sections/Portfolio';

jest.mock('next/image', () => {
  return function MockImage({ src, alt, fill, ...props }) {
    return <img src={src} alt={alt} {...props} />;
  };
});

describe('Portfolio Section', () => {
  it('renders all projects by default', () => {
    render(<Portfolio />);
    expect(screen.getByText('AI-Powered Dashboard')).toBeInTheDocument();
    expect(screen.getByText('Calorie Tracker')).toBeInTheDocument();
  });

  it('filters projects by selected category', () => {
    render(<Portfolio />);

    fireEvent.click(screen.getByRole('tab', { name: 'Applications' }));
    expect(screen.getByText('Calorie Tracker')).toBeInTheDocument();
    expect(screen.queryByText('AI-Powered Dashboard')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: 'Web Development' }));
    expect(screen.getByText('AI-Powered Dashboard')).toBeInTheDocument();
    expect(screen.queryByText('Calorie Tracker')).not.toBeInTheDocument();
  });

  it('does not render empty category tabs', () => {
    render(<Portfolio />);

    expect(screen.queryByRole('tab', { name: 'Web Design' })).not.toBeInTheDocument();
  });

  it('exposes each project Code and Live Demo link once to assistive tech', () => {
    render(<Portfolio />);

    expect(screen.getAllByRole('link', { name: 'Code' })).toHaveLength(2);
    expect(screen.getAllByRole('link', { name: 'Live Demo' })).toHaveLength(2);
  });
});
