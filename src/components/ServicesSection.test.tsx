import { screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import ServicesSection from '../components/ServicesSection';
import { renderWithProvider } from '../test/test-utils';

describe('ServicesSection Component', () => {
  it('renders the section title', () => {
    renderWithProvider(<ServicesSection />);

    expect(screen.getByText(/How I can help/i)).toBeInTheDocument();
  });

  it('renders all service items', () => {
    renderWithProvider(<ServicesSection />);

    expect(screen.getByText(/Design cloud-native architectures/i)).toBeInTheDocument();
    expect(screen.getByText(/Build and scale Kubernetes platforms/i)).toBeInTheDocument();
    expect(screen.getByText(/Improve reliability, performance and security/i)).toBeInTheDocument();
    expect(screen.getByText(/Automate infrastructure and CI\/CD/i)).toBeInTheDocument();
    expect(screen.getByText(/Design AI-ready systems/i)).toBeInTheDocument();
    expect(screen.getByText(/Build agent platforms: harnesses, MCP servers, memory and skills/i)).toBeInTheDocument();
    expect(screen.getByText(/Deploy self-hosted LLM inference and gateways/i)).toBeInTheDocument();
  });

  it('renders numbered service items', () => {
    renderWithProvider(<ServicesSection />);

    expect(screen.getByText('01')).toBeInTheDocument();
    expect(screen.getByText('02')).toBeInTheDocument();
    expect(screen.getByText('03')).toBeInTheDocument();
    expect(screen.getByText('04')).toBeInTheDocument();
    expect(screen.getByText('05')).toBeInTheDocument();
    expect(screen.getByText('06')).toBeInTheDocument();
    expect(screen.getByText('07')).toBeInTheDocument();
  });

  it('has correct CSS classes applied', () => {
    renderWithProvider(<ServicesSection />);

    // Find the section by its ID attribute
    const section = document.querySelector('#services');
    expect(section).toBeInTheDocument();
    expect(section).toHaveClass('py-24', 'md:py-32', 'border-t');

    const serviceItems = screen.getAllByText(/Design cloud-native|Build and scale|Improve reliability|Automate infrastructure|Design AI-ready|Build agent platforms|Deploy self-hosted/);
    serviceItems.forEach(item => {
      expect(item).toHaveClass('text-xl', 'md:text-2xl', 'font-display', 'font-medium');
    });
  });

  it('applies hover effects correctly', () => {
    renderWithProvider(<ServicesSection />);

    const serviceItem = screen.getByText(/Design cloud-native architectures/i);
    expect(serviceItem).toHaveClass('group-hover:text-accent');
  });

  it('renders animated elements', () => {
    renderWithProvider(<ServicesSection />);

    const animatedElements = document.querySelectorAll('.fade-ready');
    expect(animatedElements.length).toBeGreaterThan(0);
  });

  it('formats numbers correctly', () => {
    renderWithProvider(<ServicesSection />);

    const numberElements = screen.getAllByText(/0\d/);
    expect(numberElements.length).toBe(7);

    numberElements.forEach(num => {
      expect(num).toHaveClass('text-accent', 'font-display', 'tabular-nums');
    });
  });
});