import { test as base } from '@playwright/test';

type Fixtures = {
  products: { productName: string };
};

export const customtest = base.extend<Fixtures>({
  products: { productName: 'ZARA COAT 3' },
});

export { expect } from '@playwright/test';

// type Fixtures = {
//   products: { productName: string };
// };

// export const test = base.extend<Fixtures>({
//   products: { productName: 'ZARA COAT 3' },
// });

// export { expect } from '@playwright/test';