import { useGetSiteSettings } from "@workspace/api-client-react";

export const DEFAULT_SETTINGS = {
  ceo_name: "Marcus J. Haverford",
  ceo_image: null as string | null,
  address_ny: "2 Broadway\nNew York, NY 10004",
  address_ak: "2121 Peger Rd\nFairbanks, AK 99709",
  phone: "",
};

export function useSiteSettings() {
  const { data, isLoading } = useGetSiteSettings({ query: { staleTime: 10_000 } });
  return {
    ceo_name: data?.ceo_name ?? DEFAULT_SETTINGS.ceo_name,
    ceo_image: data?.ceo_image ?? DEFAULT_SETTINGS.ceo_image,
    address_ny: data?.address_ny ?? DEFAULT_SETTINGS.address_ny,
    address_ak: data?.address_ak ?? DEFAULT_SETTINGS.address_ak,
    phone: data?.phone ?? DEFAULT_SETTINGS.phone,
    isLoading,
  };
}
