import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { TaskSchema } from '@/common/types';
import { SchemaForm } from '@/components/SchemaForm';

// NOTE - Mock matchMedia for Radix UI
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn().mockImplementation((query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
});

// NOTE - Mock ResizeObserver for Radix UI
global.ResizeObserver = class ResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
};

// NOTE - Mock user provider
vi.mock('@/components/layout/UserProvider', () => ({
  useUser: () => ({ user: { role: 'processor' } }),
}));

const mockSchema: TaskSchema = {
  schemaRef: 'test',
  title: 'Test Schema',
  description: 'Desc',
  sections: [
    {
      key: 'sec1',
      heading: 'Section 1',
      fields: [
        { key: 'fieldA', label: 'Field A', type: 'text', required: true },
        {
          key: 'fieldB',
          label: 'Field B',
          type: 'text',
          visibleWhen: { field: 'fieldA', equals: 'show' },
        },
        { key: 'fieldC', label: 'Field C', type: 'text' },
      ],
    },
  ],
  actions: [
    {
      key: 'submit',
      label: 'Submit',
      variant: 'primary',
      requiresAllRequired: true,
    },
  ],
  roleVisibility: {
    processor: {
      hiddenFields: ['fieldC'],
      disabledActions: [],
    },
  },
};

describe('SchemaForm', () => {
  it('renders fields and restricts visibility based on role', () => {
    render(
      <SchemaForm
        schema={mockSchema}
        initialData={{}}
        taskId='1'
        onClose={() => {}}
      />,
    );

    // NOTE - fieldA should be visible
    expect(screen.getByText(/Field A/)).toBeInTheDocument();

    // NOTE - fieldB should be hidden initially (visibleWhen condition not met)
    expect(screen.queryByText(/Field B/)).not.toBeInTheDocument();

    // NOTE - fieldC should be hidden by role (processor)
    expect(screen.queryByText(/Field C/)).not.toBeInTheDocument();
  });

  it('evaluates visibleWhen conditionally', () => {
    render(
      <SchemaForm
        schema={mockSchema}
        initialData={{ fieldA: 'show' }}
        taskId='1'
        onClose={() => {}}
      />,
    );

    // NOTE - fieldB should now be visible because initialData makes fieldA = "show"
    expect(screen.getByText(/Field B/)).toBeInTheDocument();
  });
});
