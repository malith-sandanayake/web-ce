import React from 'react';
import { HomePage, HomePageProps } from '@/pages/HomePage';

export const Home: React.FC<HomePageProps> = (props) => {
  return <HomePage {...props} />;
};
