import type { ListResponse, Network, NetworkCode } from './types';

export const networks: ListResponse<Network> = {
  data: [
    { code: 'IG', name: 'Instagram' },
    { code: 'IN', name: 'LinkedIn' },
    { code: 'FB', name: 'Facebook' },
    { code: 'PI', name: 'Pinterest' },
    { code: 'GB', name: 'Google Business Profile' },
    { code: 'YT', name: 'YouTube' },
    { code: 'TT', name: 'TikTok' },
  ],
};

export const networkName = (code: NetworkCode): string =>
  networks.data.find((n) => n.code === code)?.name ?? code;
