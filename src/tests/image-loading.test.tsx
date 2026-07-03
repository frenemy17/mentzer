import { render, fireEvent, waitFor } from '@testing-library/react';
import { MyApp } from '../pages/_app';
import { rest } from 'msw';
import { setupServer } from 'msw/node';

const server = setupServer(
  rest.get('/images/iron-logo.png', (req, res, ctx) => {
    return res(ctx.delay('infinite')); // delay the response to simulate slow network
  })
);

describe('Image loading', () => {
  it('should load image lazily', async () => {
    const { getByAltText } = render(<MyApp />);
    const image = getByAltText('Iron Logo');
    expect(image).not.toBeVisible(); // image should not be visible initially

    // scroll to the image to trigger lazy loading
    fireEvent.scroll(window, { target: { scrollY: 1000 } });
    await waitFor(() => expect(image).toBeVisible()); // image should be visible after scrolling
  });
});
