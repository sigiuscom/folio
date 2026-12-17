import { screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import AgentStackSection from '../components/AgentStackSection';
import { renderWithProvider } from '../test/test-utils';

describe('AgentStackSection Component', () => {
  it('renders the section title and intro', () => {
    renderWithProvider(<AgentStackSection />);

    expect(screen.getByText(/AI Agents & Inference/i)).toBeInTheDocument();
    expect(screen.getByText(/the layer where agents and self-hosted models run/i)).toBeInTheDocument();
  });

  it('renders all three groups', () => {
    renderWithProvider(<AgentStackSection />);

    expect(screen.getByText('Agent platforms')).toBeInTheDocument();
    expect(screen.getByText('LLM inference')).toBeInTheDocument();
    expect(screen.getByText('Platform for AI workloads')).toBeInTheDocument();
  });

  it('mentions agent tooling and inference infrastructure', () => {
    renderWithProvider(<AgentStackSection />);

    expect(screen.getByText(/MCP servers and tool integrations/i)).toBeInTheDocument();
    expect(screen.getByText(/vLLM serving on DGX Spark \(GB10\) and NVIDIA L40 GPU clusters/i)).toBeInTheDocument();
    expect(screen.getByText(/AKS with Karpenter node autoscaling and rotation/i)).toBeInTheDocument();
  });

  it('has correct section id and structure', () => {
    renderWithProvider(<AgentStackSection />);

    const section = document.querySelector('#agents');
    expect(section).toBeInTheDocument();
    expect(section).toHaveClass('py-24', 'md:py-32', 'border-t');
    expect(screen.getAllByRole('article')).toHaveLength(3);
    expect(screen.getAllByRole('listitem')).toHaveLength(15);
  });
});
