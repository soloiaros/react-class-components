import { describe, it, expect } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import ClassInput from '../components/ClassInput';
import userEvent from '@testing-library/user-event';

describe('ClassInput component', () => {
    
    it('renders correct heading', () => {
        render(<ClassInput name="Class based component" />);

        expect(screen.getByRole('heading', {name: 'Class based component'}).textContent).toMatch(/class based component/i);
    });

    it('changes the todo text after interaction', async () => {
        const user = userEvent.setup();

        render(<ClassInput />);
        
        let todo = screen.getAllByLabelText('task')[0]
        
        let todoText = within(todo).getByRole('paragraph').textContent;
        const editBtn = screen.getAllByRole('button', {name: /edit/i})[0];
        await user.click(editBtn);
        
        const editField = screen.getByDisplayValue(todoText, {exact: false});
        await user.clear(editField);
        await user.type(editField, 'EDIT');
        
        const resubmitBtn = within(todo).getByRole('button', {name: /resubmit/i});
        await user.click(resubmitBtn);

        todo = screen.getAllByLabelText('task')[0]
        todoText = within(todo).getByRole('paragraph').textContent;

        expect(todoText).toBe('EDIT');
    })
})