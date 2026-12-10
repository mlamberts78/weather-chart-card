# HTRN Weather Chart Card

[![HACS Custom](https://img.shields.io/badge/HACS-Custom-41BDF5.svg)](https://github.com/hacs/integration)
[![GitHub release](https://img.shields.io/github/v/release/fancygaphtrn/htrn-weather-chart-card?style=flat-square)](https://github.com/fancygaphtrn/htrn-weather-chart-card/releases/latest)
[![Downloads](https://img.shields.io/github/downloads/fancygaphtrn/htrn-weather-chart-card/total?style=flat-square)](https://github.com/fancygaphtrn/htrn-weather-chart-card/releases)

Custom weather card with charts for Home Assistant. Fork of [mlamberts78/weather-chart-card](https://github.com/mlamberts78/weather-chart-card), updated to support `twice_daily` forecasts and optional extra sensors in the attributes section.

Setting `number_of_forecasts` to a high number makes the forecast area horizontally scrollable, which is useful for hourly forecasts.
<img width="672" height="695" alt="image" src="https://github.com/user-attachments/assets/040bcc53-9d7b-49ee-bcdb-dfd4ad46f975" />

> This card uses the type `custom:htrn-weather-chart-card`, so it can be installed alongside the original.

## Installation

### HACS (recommended)

1. In Home Assistant, open **HACS**.
2. Open the three-dot menu (top right) and choose **Custom repositories**.
3. Add `https://github.com/fancygaphtrn/htrn-weather-chart-card` with category **Dashboard** (called *Lovelace* in older HACS versions).
4. Find **HTRN Weather Chart Card** in HACS and click **Download**.
5. Reload your browser (hard refresh). HACS adds the dashboard resource automatically.

### Manual

1. Download `htrn-weather-chart-card.zip` from the [latest release](https://github.com/fancygaphtrn/htrn-weather-chart-card/releases/latest).
2. Extract it into `<config>/www/htrn-weather-chart-card/` (the JS file plus the `icons` and `icons2` folders).
3. Add the resource, either under **Settings → Dashboards → Resources** or in YAML:

```yaml
lovelace:
  mode: yaml
  resources:
    - url: /local/htrn-weather-chart-card/htrn-weather-chart-card.js
      type: module
```

## Configuration variables

### Card options

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| type | string | **Required** | Should be `custom:htrn-weather-chart-card`. |
| entity | string | **Required** | An entity_id with the `weather` domain. |
| temp | string | none | An entity_id for a custom temperature sensor. |
| press | string | none | An entity_id for a custom pressure sensor. |
| humid | string | none | An entity_id for a custom humidity sensor. |
| uv | string | none | An entity_id for a custom UV index sensor. |
| winddir | string | none | An entity_id for a custom wind bearing sensor (value in degrees). |
| windspeed | string | none | An entity_id for a custom wind speed sensor. |
| feels_like | string | none | An entity_id for a custom feels like temperature sensor. |
| dew_point | string | none | An entity_id for a custom dew point sensor. |
| wind_gust_speed | string | none | An entity_id for a custom wind gust speed sensor. |
| visibility | string | none | An entity_id for a custom visibility sensor. |
| description | string | none | An entity_id for a custom weather description sensor. |
| title | string | none | Card title. |
| show_main | boolean | true | Show or hide the section with current condition and temperature. |
| show_temperature | boolean | true | Show or hide the current temperature. |
| show_current_condition | boolean | true | Show or hide the current weather condition. |
| show_attributes | boolean | true | Show or hide the attributes section (pressure, humidity, wind, etc.). |
| show_sun | boolean | true | Show or hide the sunset information. |
| show_time | boolean | false | Show or hide the current time. |
| show_time_seconds | boolean | false | Show or hide seconds in the current time. |
| show_day | boolean | false | Show or hide the current day (only when show_time is true). |
| show_date | boolean | false | Show or hide the current date (only when show_time is true). |
| show_humidity | boolean | true | Show or hide humidity. |
| show_pressure | boolean | true | Show or hide pressure. |
| show_wind_direction | boolean | true | Show or hide wind direction. |
| show_wind_speed | boolean | true | Show or hide wind speed. |
| show_feels_like | boolean | false | Show or hide feels like temperature. |
| show_dew_point | boolean | false | Show or hide dew point. |
| show_wind_gust_speed | boolean | false | Show or hide wind gust speed. |
| show_visibility | boolean | false | Show or hide visibility. |
| show_description | boolean | false | Show or hide the weather description. |
| show_last_changed | boolean | false | Show or hide when data last changed. |
| use_12hour_format | boolean | false | Display time in 12-hour format (AM/PM). |
| icons | string | none | Path to custom svg icons, for example `/local/weather-icons/`. |
| animated_icons | boolean | false | Enable animated icons. |
| icon_style | string | style1 | `style1` or `style2` animated icon set. |
| icons_size | number | 25 | Size of animated or custom icons in pixels. |
| current_temp_size | number | 28 | Size of the current temperature in pixels. |
| time_size | number | 26 | Size of the current time in pixels. |
| day_date_size | number | 15 | Size of the current day and date in pixels. |
| forecast | object | none | See [forecast options](#forecast-options). |
| units | object | none | See [units of measurement](#units-of-measurement). |
| locale | string | none | See [supported languages](#supported-languages). |
| autoscroll | boolean | false | Update the chart each hour, hiding prior forecast datapoints. |
| option1 | string | none | Optional entity_id to show in the attributes panel. |
| option2 | string | none | Optional entity_id to show in the attributes panel. |
| option3 | string | none | Optional entity_id to show in the attributes panel. |

### Forecast options

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| precipitation_type | string | rainfall | Show precipitation as `rainfall` or `probability`. |
| show_probability | boolean | false | Also show probability when precipitation_type is rainfall (when available). |
| labels_font_size | number | 11 | Font size for temperature and precipitation labels. |
| precip_bar_size | number | 100 | Thickness of precipitation bars (1-100). |
| temperature1_color | string | rgba(255, 152, 0, 1.0) | First temperature line color. |
| temperature2_color | string | rgba(68, 115, 158, 1.0) | Second temperature line color. |
| precipitation_color | string | rgba(132, 209, 253, 1.0) | Precipitation bar color. |
| chart_datetime_color | string | primary-text-color | Chart day or hour color. |
| chart_text_color | string | none | Chart text color. |
| chart_height | number | 180 | Forecast chart height. |
| condition_icons | boolean | true | Show or hide forecast condition icons. |
| show_wind_forecast | boolean | true | Show or hide wind forecast. |
| round_temp | boolean | false | Round the forecast temperatures. |
| style | string | style1 | Chart style: `style1` or `style2`. |
| type | string | daily | Forecast type: `twice_daily`, `daily` or `hourly` (if available). |
| number_of_forecasts | number | 0 | Number of forecasts to display. `0` is automatic. A high number makes the area scrollable. |
| disable_animation | boolean | false | Disable the chart animation. |

### Units of measurement

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| pressure | string | none | Convert to `hPa`, `mmHg` or `inHg`. |
| speed | string | none | Convert to `km/h`, `m/s`, `Bft` or `mph`. |

### Custom icons

Icons must be svg files named as in the [upstream icon list](https://github.com/mlamberts78/weather-chart-card/blob/master/src/const.js#L24).

## Example usage

Card with current time, date and day:

```yaml
type: custom:htrn-weather-chart-card
entity: weather.weather_home
show_time: true
show_day: true
show_date: true
animated_icons: true
icon_style: style1
```

Style2 chart:

```yaml
type: custom:htrn-weather-chart-card
entity: weather.my_home
forecast:
  style: style2
```

Chart only:

```yaml
type: custom:htrn-weather-chart-card
entity: weather.my_home
show_main: false
show_attributes: false
forecast:
  condition_icons: false
  show_wind_forecast: false
```

Custom units:

```yaml
type: custom:htrn-weather-chart-card
entity: weather.my_home
units:
  pressure: mmHg
  speed: m/s
```

## Supported languages

| Language | Locale | Language | Locale |
| --- | --- | --- | --- |
| Bulgarian | bg | Lithuanian | lt |
| Catalan | ca | Norwegian | no |
| Czech | cs | Polish | pl |
| Danish | da | Portuguese | pt |
| Dutch | nl | Romanian | ro |
| English | en | Russian | ru |
| Finnish | fi | Slovak | sk |
| French | fr | Spanish | es |
| German | de | Swedish | sv |
| Greek | el | Ukrainian | uk |
| Hungarian | hu | Korean | ko |
| Italian | it | | |

## Development

```bash
npm install
npm run build   # lint + rollup, output in dist/
npm start       # watch mode, serves dist/ on port 5050
```

To publish: bump `version` in `package.json`, commit, then `git tag vX.Y.Z && git push origin vX.Y.Z`. The Release workflow builds and attaches `htrn-weather-chart-card.zip`.
