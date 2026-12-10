import fs from 'fs';
import path from 'path';

it('retains the synthetic face observer unregister API in rtc_4.2.6.171', () => {
  const header = fs
    .readFileSync(
      path.resolve(
        __dirname,
        '../../headers/rtc_4.2.6.171/custom_headers/CustomIAgoraMediaEngine.h'
      ),
      'utf8'
    )
    .replace(/\/\*[\s\S]*?\*\/|\/\/[^\n]*/g, '');

  expect(header).toMatch(
    /virtual\s+int\s+unregisterFaceInfoObserver\s*\(\s*IFaceInfoObserver\s*\*\s*observer\s*\)\s*=\s*0\s*;/
  );
});
