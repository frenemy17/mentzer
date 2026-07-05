import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react';
import ImageComponent from '../components/ImageComponent';

it('should load image', async () => {
  const { getByAltText } = render(<ImageComponent />);
  const image = getByAltText('Image');
  await waitFor(() => expect(image).toBeVisible());
});