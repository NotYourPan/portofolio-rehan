#include "wokwi-api.h"
#include <stdio.h>
#include <stdlib.h>

typedef struct {
  pin_t pin_vcc;
  pin_t pin_gnd;
  pin_t pin_do;
  pin_t pin_ao;
  uint32_t wetness_attr;
} chip_state_t;

static void chip_update(void *user_data) {
  chip_state_t *chip = (chip_state_t *)user_data;
  float wetness = attr_read_float(chip->wetness_attr); // 0 to 100

  // Map 0% wetness -> 5.0V (dry), 100% wetness -> 0.0V (wet)
  float voltage = 5.0f * (1.0f - (wetness / 100.0f));
  pin_dac_write(chip->pin_ao, voltage);

  // Active-low digital output when wetness >= 50%
  uint32_t do_state = (wetness >= 50.0f) ? LOW : HIGH;
  pin_write(chip->pin_do, do_state);
}

void chip_init(void) {
  chip_state_t *chip = malloc(sizeof(chip_state_t));
  chip->pin_vcc = pin_init("VCC", INPUT_PULLDOWN);
  chip->pin_gnd = pin_init("GND", INPUT_PULLUP);
  chip->pin_do = pin_init("DO", OUTPUT);
  chip->pin_ao = pin_init("AO", ANALOG);
  chip->wetness_attr = attr_init_float("wetness", 0.0f);

  const timer_config_t timer_config = {
    .callback = chip_update,
    .user_data = chip,
  };
  timer_t timer = timer_init(&timer_config);
  timer_start(timer, 100000, true); // update every 100ms
}
