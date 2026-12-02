import { getTable60Regions, getMainRegions, type Region } from "@/data/regions";
import RegionTableGridClient, {
  type RegionLink,
  type RegionTableGridProps,
} from "./RegionTableGridClient";

function toRegionLink(region: Region): RegionLink {
  const { slug, name, fullName, province, subDistricts } = region;
  return { slug, name, fullName, province, subDistricts };
}

function toCompactRegionLink(region: Region): RegionLink {
  const { slug, name, fullName, province } = region;
  return { slug, name, fullName, province, subDistricts: [] };
}

export default function RegionTableGrid(props: RegionTableGridProps = {}) {
  const { customRegions, ...restProps } = props;
  if (customRegions && customRegions.length > 0) {
    const mapped = customRegions.map(toCompactRegionLink);
    return (
      <RegionTableGridClient
        {...restProps}
        default60Regions={mapped}
        allMainRegions={mapped}
      />
    );
  }

  return (
    <RegionTableGridClient
      {...restProps}
      default60Regions={getTable60Regions().map(toRegionLink)}
      allMainRegions={getMainRegions().map(toRegionLink)}
    />
  );
}
