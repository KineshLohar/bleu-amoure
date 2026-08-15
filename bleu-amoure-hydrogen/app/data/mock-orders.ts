export const MOCK_ORDERS = {
    nodes: [
      {
        id: 'gid://shopify/Order/1001',
        name: '#BA-1001',
        orderNumber: 1001,
        processedAt: '2026-05-10T14:32:00Z',
        financialStatus: 'PAID',
        fulfillmentStatus: 'FULFILLED',
        statusUrl: 'https://example.com/orders/1001',
        currentTotalPrice: {
          amount: '12499.00',
          currencyCode: 'INR',
        },
        lineItems: {
          nodes: [
            {
              title: 'Royal Kundan Bridal Necklace Set',
              quantity: 1,
              variant: {
                title: 'Gold Finish',
                sku: 'BA-KND-001',
                image: {
                  url: 'https://images.unsplash.com/photo-1617038220319-276d3cfab638',
                  altText: 'Royal Kundan Necklace',
                  width: 600,
                  height: 600,
                },
                price: {
                  amount: '12499.00',
                  currencyCode: 'INR',
                },
                product: {
                  handle: 'royal-kundan-bridal-necklace',
                  title: 'Royal Kundan Bridal Necklace Set',
                },
              },
            },
          ],
        },
      },
  
      {
        id: 'gid://shopify/Order/1002',
        name: '#BA-1002',
        orderNumber: 1002,
        processedAt: '2026-04-28T09:15:00Z',
        financialStatus: 'PAID',
        fulfillmentStatus: 'IN_PROGRESS',
        statusUrl: 'https://example.com/orders/1002',
        currentTotalPrice: {
          amount: '3899.00',
          currencyCode: 'INR',
        },
        lineItems: {
          nodes: [
            {
              title: 'Emerald Statement Earrings',
              quantity: 2,
              variant: {
                title: 'Emerald Green',
                sku: 'BA-ERG-002',
                image: {
                  url: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d',
                  altText: 'Emerald Earrings',
                  width: 600,
                  height: 600,
                },
                price: {
                  amount: '1949.50',
                  currencyCode: 'INR',
                },
                product: {
                  handle: 'emerald-statement-earrings',
                  title: 'Emerald Statement Earrings',
                },
              },
            },
          ],
        },
      },
  
      {
        id: 'gid://shopify/Order/1003',
        name: '#BA-1003',
        orderNumber: 1003,
        processedAt: '2026-03-14T18:40:00Z',
        financialStatus: 'REFUNDED',
        fulfillmentStatus: 'FULFILLED',
        statusUrl: 'https://example.com/orders/1003',
        currentTotalPrice: {
          amount: '2499.00',
          currencyCode: 'INR',
        },
        lineItems: {
          nodes: [
            {
              title: 'Pearl Drop Earrings',
              quantity: 1,
              variant: {
                title: 'Classic Pearl',
                sku: 'BA-PRL-003',
                image: {
                  url: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908',
                  altText: 'Pearl Earrings',
                  width: 600,
                  height: 600,
                },
                price: {
                  amount: '2499.00',
                  currencyCode: 'INR',
                },
                product: {
                  handle: 'pearl-drop-earrings',
                  title: 'Pearl Drop Earrings',
                },
              },
            },
          ],
        },
      },
    ],
  
    pageInfo: {
      hasNextPage: true,
      hasPreviousPage: false,
      startCursor: 'cursor-start-1001',
      endCursor: 'cursor-end-1003',
    },
  };

  export const mockOrder = {
    id: 'gid://shopify/Order/5829102',
  
    name: '#BA-5829102',
  
    orderNumber: 5829102,
  
    confirmationNumber: 'BA92XK22',
  
    processedAt: '2026-05-10T14:32:00Z',
  
    financialStatus: 'PAID',
  
    fulfillmentStatus: 'FULFILLED',
  
    statusUrl:
      'https://checkout.shopify.com/orders/mock-status-5829102',
  
    currentTotalPrice: {
      amount: '12499.00',
      currencyCode: 'INR',
    },
  
    currentSubtotalPrice: {
      amount: '10999.00',
      currencyCode: 'INR',
    },
  
    currentTotalTax: {
      amount: '1500.00',
      currencyCode: 'INR',
    },
  
    discountApplications: {
      nodes: [
        {
          value: {
            __typename: 'MoneyV2',
            amount: '500.00',
            currencyCode: 'INR',
          },
        },
      ],
    },
  
    shippingAddress: {
      firstName: 'Kinesh',
      lastName: 'Lohar',
      address1: '12 Silver Residency',
      address2: 'Near City Mall',
      city: 'Jaipur',
      province: 'Rajasthan',
      country: 'India',
      zip: '302001',
      phone: '+91 9876543210',
    },
  
    lineItems: {
      nodes: [
        {
          title: 'Royal Kundan Bridal Necklace Set',
  
          quantity: 1,
  
          variant: {
            title: 'Gold Finish',
  
            sku: 'BA-KND-001',
  
            image: {
              url: 'https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=600&q=80',
              altText: 'Royal Kundan Necklace',
            },
  
            price: {
              amount: '7499.00',
              currencyCode: 'INR',
            },
  
            product: {
              handle:
                'royal-kundan-bridal-necklace',
              title:
                'Royal Kundan Bridal Necklace Set',
            },
          },
        },
  
        {
          title: 'Emerald Statement Earrings',
  
          quantity: 2,
  
          variant: {
            title: 'Emerald Green',
  
            sku: 'BA-ERG-002',
  
            image: {
              url: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=600&q=80',
              altText: 'Emerald Earrings',
            },
  
            price: {
              amount: '1750.00',
              currencyCode: 'INR',
            },
  
            product: {
              handle:
                'emerald-statement-earrings',
              title:
                'Emerald Statement Earrings',
            },
          },
        },
  
        {
          title: 'Pearl Drop Earrings',
  
          quantity: 1,
  
          variant: {
            title: 'Classic Pearl',
  
            sku: 'BA-PRL-003',
  
            image: {
              url: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=600&q=80',
              altText: 'Pearl Earrings',
            },
  
            price: {
              amount: '1999.00',
              currencyCode: 'INR',
            },
  
            product: {
              handle:
                'pearl-drop-earrings',
              title: 'Pearl Drop Earrings',
            },
          },
        },
      ],
    },
  };