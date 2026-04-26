import { Input, SectionContainer, SelectInput, Typography } from '@frontend-nx2/ui';
import type { CSSProperties } from 'react';

type Props = {
  t: (key: string) => string;
  cardStyle: CSSProperties;
  checkboxStyle: CSSProperties;
  barcodeType: string;
  setBarcodeType: (value: string) => void;
  barcode: string;
  setBarcode: (value: string) => void;
  warningQuantity: string;
  setWarningQuantity: (value: string) => void;
  isNewBook?: boolean;
  setIsNewBook?: (value: boolean) => void;
  hideFromWebApp?: boolean;
  setHideFromWebApp?: (value: boolean) => void;
  isBestSeller?: boolean;
  setIsBestSeller?: (value: boolean) => void;
};

export function BarcodeAndStockSections({
  t,
  cardStyle,
  checkboxStyle,
  barcodeType,
  setBarcodeType,
  barcode,
  setBarcode,
  warningQuantity,
  setWarningQuantity,
  isNewBook,
  setIsNewBook,
  hideFromWebApp,
  setHideFromWebApp,
  isBestSeller,
  setIsBestSeller,
}: Props) {
  return (
    <>
      <SectionContainer
        label={t('app.inventoryAdd.barcodeInfo')}
        labelTone="muted"
        containerClassName="p-5"
        containerStyle={cardStyle}
      >
          <div className="grid gap-3 md:grid-cols-2">
            <div className="space-y-1">
              <SelectInput
                name="barcodeType"
                label={t('app.inventoryAdd.barcodeType')}
                value={barcodeType}
                onValueChange={setBarcodeType}
                options={[
                  {
                    value: 'book_barcode',
                    label: t('app.inventoryAdd.bookBarcode'),
                  },
                  { value: 'no_barcode', label: t('app.inventoryAdd.noBarcode') },
                ]}
              />
            </div>
            <div className="space-y-1">
              <Input
                name="barcode"
                label={t('app.inventoryAdd.barcode')}
                required
                value={barcode}
                inputMode="numeric"
                pattern="[0-9]{13}"
                maxLength={13}
                readOnly={barcodeType === 'no_barcode'}
                onChange={(event) =>
                  setBarcode(event.target.value.replace(/\D/g, '').slice(0, 13))
                }
                className="w-full"
              />
            </div>
          </div>
      </SectionContainer>
      <SectionContainer
        label={t('app.inventoryAdd.settingsTitle')}
        labelTone="muted"
        containerClassName="p-5"
        containerStyle={cardStyle}
      >
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                {setIsNewBook ? (
                  <input
                    type="checkbox"
                    name="isNewBook"
                    checked={Boolean(isNewBook)}
                    onChange={(event) => setIsNewBook(event.target.checked)}
                    className="h-4 w-4 rounded border focus-accent"
                    style={checkboxStyle}
                  />
                ) : (
                  <input
                    type="checkbox"
                    name="isNewBook"
                    className="h-4 w-4 rounded border focus-accent"
                    style={checkboxStyle}
                  />
                )}
                <Typography variant="caption" tone="title">
                  {t('app.inventoryAdd.isNewBook')}
                </Typography>
              </div>
              <div className="flex items-center gap-2">
                {setHideFromWebApp ? (
                  <input
                    type="checkbox"
                    name="hideFromWebApp"
                    checked={Boolean(hideFromWebApp)}
                    onChange={(event) =>
                      setHideFromWebApp(event.target.checked)
                    }
                    className="h-4 w-4 rounded border focus-accent"
                    style={checkboxStyle}
                  />
                ) : (
                  <input
                    type="checkbox"
                    name="hideFromWebApp"
                    className="h-4 w-4 rounded border focus-accent"
                    style={checkboxStyle}
                  />
                )}
                <Typography variant="caption" tone="title">
                  {t('app.inventoryAdd.hideFromWebApp')}
                </Typography>
              </div>
              <div className="flex items-center gap-2">
                {setIsBestSeller ? (
                  <input
                    type="checkbox"
                    name="isBestSeller"
                    checked={Boolean(isBestSeller)}
                    onChange={(event) => setIsBestSeller(event.target.checked)}
                    className="h-4 w-4 rounded border focus-accent"
                    style={checkboxStyle}
                  />
                ) : (
                  <input
                    type="checkbox"
                    name="isBestSeller"
                    className="h-4 w-4 rounded border focus-accent"
                    style={checkboxStyle}
                  />
                )}
                <Typography variant="caption" tone="title">
                  {t('app.inventoryAdd.isBestSeller')}
                </Typography>
              </div>
            </div>
            <div className="space-y-1">
              <Input
                name="warningQuantity"
                label={t('app.inventoryAdd.warningQuantity')}
                value={warningQuantity}
                inputMode="numeric"
                onChange={(event) =>
                  setWarningQuantity(event.target.value.replace(/[^0-9]/g, ''))
                }
                className="w-full"
              />
            </div>
          </div>
      </SectionContainer>
    </>
  );
}
