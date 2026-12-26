import data from "./mongolian-location.json"

export const getProvinces = () => data.provinces

export const getDistricts = (provinceCode) =>
  data.provinces.find((p) => p.code === provinceCode)?.districts || []
