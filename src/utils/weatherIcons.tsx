import React from "react";

import {
  WiDaySunny,
  WiCloudy,
  WiCloudyGusts,
  WiSprinkle,
  WiThunderstorm,
  WiSnow,
  WiFog,
} from "react-icons/wi";

export const weatherIcons: Record<string, React.ReactElement> = {
  "01d": <WiDaySunny />,
  "01n": <WiDaySunny />,

  "02d": <WiCloudyGusts />,
  "02n": <WiCloudyGusts />,

  "03d": <WiCloudy />,
  "03n": <WiCloudy />,

  "04d": <WiCloudyGusts />,
  "04n": <WiCloudyGusts />,

  "09d": <WiSprinkle />,
  "09n": <WiSprinkle />,

  "10d": <WiSprinkle />,
  "10n": <WiSprinkle />,

  "11d": <WiThunderstorm />,
  "11n": <WiThunderstorm />,

  "13d": <WiSnow />,
  "13n": <WiSnow />,

  "50d": <WiFog />,
  "50n": <WiFog />,
};