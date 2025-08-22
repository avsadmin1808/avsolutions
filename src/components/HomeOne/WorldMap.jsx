import { useEffect, useRef } from "react";
import * as am5 from "@amcharts/amcharts5";
import * as am5map from "@amcharts/amcharts5/map";
import am5themes_Animated from "@amcharts/amcharts5/themes/Animated";

export default function WorldMap() {
  const chartRef = useRef(null);

  useEffect(() => {
    let root;

    (async () => {
      // ✅ Load geodata dynamically from CDN
      const module = await import("https://cdn.amcharts.com/lib/5/geodata/worldLow.js");
      const am5geodata_worldLow = module.default;

      root = am5.Root.new(chartRef.current);
      root.setThemes([am5themes_Animated.new(root)]);

      const chart = root.container.children.push(
        am5map.MapChart.new(root, {
          panX: "rotateX",
          panY: "rotateY",
          projection: am5map.geoMercator(),
        })
      );

      const polygonSeries = chart.series.push(
        am5map.MapPolygonSeries.new(root, {
          geoJSON: am5geodata_worldLow,
          exclude: ["AQ"],
        })
      );

      chart.appear(1000, 100);
    })();

    return () => {
      if (root) {
        root.dispose();
      }
    };
  }, []);

  return <div ref={chartRef} className="w-full h-screen" />;
}