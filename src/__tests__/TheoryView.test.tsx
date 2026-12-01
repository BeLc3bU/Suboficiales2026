import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { TheoryView } from '@/components/TheoryView';
import type { Topic } from '@/types';

const mockTopics: Topic[] = [
  {
    id: 'tema_1',
    title: 'Tema 1: Formas verbales, To be y Presente simple',
    badge: 'Tema 1',
    questions: [],
  },
];

describe('TheoryView (Ficha Rápida 3x3 de Tiempos Verbales)', () => {
  it('renderiza la guía 3x3, los 9 tiempos, los 4 duelos y el mini test', () => {
    render(
      <TheoryView
        topics={mockTopics}
        onStartTopicQuiz={vi.fn()}
        onOpenTopics={vi.fn()}
      />,
    );

    expect(screen.getByText('Ficha Rápida de Tiempos Verbales y Usos')).toBeTruthy();
    expect(screen.getByRole('heading', { name: 'Present Simple' })).toBeTruthy();
    expect(screen.getByRole('heading', { name: 'Past Perfect' })).toBeTruthy();
    expect(screen.getByRole('heading', { name: 'Future Continuous' })).toBeTruthy();
    expect(screen.getByText('Los 4 Duelos Clave (donde más se falla)')).toBeTruthy();
    expect(screen.getByText('Mini Test Express: Detecta el chivato')).toBeTruthy();
  });

  it('filtra las tarjetas por grupo temporal (Pasado)', () => {
    render(
      <TheoryView
        topics={mockTopics}
        onStartTopicQuiz={vi.fn()}
        onOpenTopics={vi.fn()}
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Pasado (3)' }));

    expect(screen.getByRole('heading', { name: 'Past Simple' })).toBeTruthy();
    expect(screen.getByRole('heading', { name: 'Past Continuous' })).toBeTruthy();
    expect(screen.getByRole('heading', { name: 'Past Perfect' })).toBeTruthy();
    expect(screen.queryByRole('heading', { name: 'Present Simple' })).toBeNull();
    expect(screen.queryByText('Los 4 Duelos Clave (donde más se falla)')).toBeNull();
  });

  it('activa el modo repaso difuminando bloques y permite revelarlos al hacer clic', () => {
    render(
      <TheoryView
        topics={mockTopics}
        onStartTopicQuiz={vi.fn()}
        onOpenTopics={vi.fn()}
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: /Modo repaso: Ocultar usos/i }));
    expect(screen.getByText(/Modo repaso activo:/i)).toBeTruthy();

    const blurredBlocks = document.querySelectorAll('.blur-\\[6px\\]');
    expect(blurredBlocks.length).toBe(9);

    fireEvent.click(blurredBlocks[0]);
    expect(document.querySelectorAll('.blur-\\[6px\\]').length).toBe(8);
  });

  it('actualiza el marcador del mini test express y permite enlazar al tema relacionado', () => {
    const onStartTopicQuiz = vi.fn();
    render(
      <TheoryView
        topics={mockTopics}
        onStartTopicQuiz={onStartTopicQuiz}
        onOpenTopics={vi.fn()}
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: 'is going to rain' }));
    expect(screen.getByText('1 / 6 aciertos')).toBeTruthy();
    expect(screen.getByText('Correcto.')).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: 'Tema 1' }));
    expect(onStartTopicQuiz).toHaveBeenCalledWith(mockTopics[0], 'practice');
  });
});
