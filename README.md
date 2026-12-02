# Firebase ile Kullanıcı Yönetimi

React Native Firebase ile e-posta / anonim giriş ve Firestore üzerinde kullanıcı ekleme, listeleme, güncelleme ve silme (CRUD).

![Uygulama ekranı](docs/ekran.png)

## Neler var

- `@react-native-firebase/auth` ile kayıt, giriş ve anonim giriş
- `@react-native-firebase/firestore` ile koleksiyon okuma / yazma
- `@faker-js/faker` ile rastgele test kullanıcıları
- Kullanıcı detayı, güncelleme ve silme modalları

## Kurulum

Bu proje Firebase kullanır. Kendi Firebase projenden indirdiğin `google-services.json` dosyasını `android/app/` klasörüne koy (güvenlik nedeniyle repoya eklenmedi).

```bash
npm install
npx react-native start
npx react-native run-android
```
