"use client";

import { Button } from '@/components/ui/button';
import { UserButton } from '@clerk/nextjs';
import React from 'react';

const Page = () => {
  return (
    <div>
      <h2>Rafi</h2>
      <Button>R</Button>
      <UserButton/>
    </div>
  );
}

export default Page;

