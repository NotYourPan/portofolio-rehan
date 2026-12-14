#include <WiFi.h>
#include <WiFiClientSecure.h>
#include <UniversalTelegramBot.h>
#include <ArduinoJson.h>

// Konfigurasi WiFi
const char* ssid = "NAMA_WIFI_ANDA";
const char* password = "PASSWORD_WIFI_ANDA";

// Konfigurasi Telegram
#define BOT_TOKEN "MASUKKAN_TOKEN_BOT_ANDA"
#define CHAT_ID "MASUKKAN_CHAT_ID_ANDA"

WiFiClientSecure client;
UniversalTelegramBot bot(BOT_TOKEN, client);

// Konfigurasi Pin Sensor Hujan
const int rainDigitalPin = 27;
const int rainAnalogPin = 34;

// Variabel Timer & Status
unsigned long lastTimeBotRan = 0;
const unsigned long botRequestDelay = 1000; // Cek pesan masuk tiap 1 detik
bool isRaining = false;

void handleNewMessages(int numNewMessages) {
  for (int i = 0; i < numNewMessages; i++) {
    String chat_id = String(bot.messages[i].chat_id);
    if (chat_id != CHAT_ID) {
      bot.sendMessage(chat_id, "Akses ditolak. Perangkat ini bersifat pribadi.", "");
      continue;
    }

    String text = bot.messages[i].text;
    String from_name = bot.messages[i].from_name;

    if (text == "/start") {
      String welcome = "Halo, " + from_name + "!\n";
      welcome += "Sistem Monitoring Hujan ESP32 aktif.\n\n";
      welcome += "Gunakan perintah berikut:\n";
      welcome += "/status - Cek kondisi cuaca & nilai sensor saat ini";
      bot.sendMessage(chat_id, welcome, "");
    }

    if (text == "/status") {
      int digitalVal = digitalRead(rainDigitalPin);
      int analogVal = analogRead(rainAnalogPin);
      
      // Konversi nilai analog (4095 = kering total, 0 = basah penuh) ke persentase kebasahan
      int wetnessPercent = map(analogVal, 4095, 0, 0, 100);
      wetnessPercent = constrain(wetnessPercent, 0, 100);

      String statusMsg = "📊 *STATUS SENSOR HUJAN*\n";
      statusMsg += "Kondisi: " + String(digitalVal == LOW ? "🌧️ Hujan / Basah" : "☀️ Cerah / Kering") + "\n";
      statusMsg += "Tingkat Kebasahan: " + String(wetnessPercent) + "%\n";
      statusMsg += "Nilai Analog (ADC): " + String(analogVal);

      bot.sendMessage(chat_id, statusMsg, "Markdown");
    }
  }
}

void setup() {
  Serial.begin(115200);

  pinMode(rainDigitalPin, INPUT);
  // Pin 34 adalah input-only, tidak perlu pinMode

  // Koneksi ke WiFi
  WiFi.mode(WIFI_STA);
  WiFi.begin(ssid, password);
  client.setInsecure(); // Mengabaikan verifikasi sertifikat SSL root untuk ESP32

  Serial.print("Menghubungkan ke WiFi");
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  Serial.println("\nWiFi Terhubung! IP: " + WiFi.localIP().toString());

  // Kirim pesan saat perangkat pertama kali menyala
  bot.sendMessage(CHAT_ID, "🟢 Sistem IoT Sensor Hujan ESP32 telah online!", "");
}

void loop() {
  // 1. Pembacaan Sensor untuk Notifikasi Otomatis
  int currentRainState = digitalRead(rainDigitalPin); // LOW = Terdeteksi air, HIGH = Kering
  int analogVal = analogRead(rainAnalogPin);
  int wetnessPercent = constrain(map(analogVal, 4095, 0, 0, 100), 0, 100);

  if (currentRainState == LOW && !isRaining) {
    isRaining = true;
    String alert = "⚠️ *PERINGATAN HUJAN!*\n";
    alert += "Sensor mendeteksi tetesan air.\n";
    alert += "Intensitas kebasahan awal: " + String(wetnessPercent) + "%";
    bot.sendMessage(CHAT_ID, alert, "Markdown");
    Serial.println("Notifikasi Hujan Terkirim.");
  } 
  else if (currentRainState == HIGH && isRaining) {
    isRaining = false;
    String clearMsg = "✅ *HUJAN REDA*\n";
    clearMsg += "Permukaan sensor kembali kering.";
    bot.sendMessage(CHAT_ID, clearMsg, "Markdown");
    Serial.println("Notifikasi Reda Terkirim.");
  }

  // 2. Pengecekan Pesan Masuk dari Telegram
  if (millis() - lastTimeBotRan > botRequestDelay) {
    int numNewMessages = bot.getUpdates(bot.last_message_received + 1);
    while (numNewMessages) {
      handleNewMessages(numNewMessages);
      numNewMessages = bot.getUpdates(bot.last_message_received + 1);
    }
    lastTimeBotRan = millis();
  }
}