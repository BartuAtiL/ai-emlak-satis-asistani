export type EarlyAccessApplication = {
  id: string;
  full_name: string;
  email: string;
  portfolio_link: string | null;
  instagram: string | null;
  design_category: string;
  sold_before: string;
  created_at: string;
};

export type ApplicationInsert = {
  full_name: string;
  email: string;
  portfolio_link: string | null;
  instagram: string | null;
  design_category: string;
  sold_before: string;
};
