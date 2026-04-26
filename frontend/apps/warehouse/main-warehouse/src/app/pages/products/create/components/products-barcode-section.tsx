import { Input, SectionContainer, SelectInput } from '@frontend-nx2/ui';
import type { useProductsCreateController } from '../hooks/use-products-create-controller';

type Controller = ReturnType<typeof useProductsCreateController>;

type ProductsBarcodeSectionProps = {
  controller: Controller;
  cardStyle: Record<string, string>;
};

export function ProductsBarcodeSection({
  controller,
  cardStyle,
}: ProductsBarcodeSectionProps) {
  return (
    <SectionContainer
      label="Shtrixkod ma'lumoti"
      labelTone="muted"
      containerClassName="p-5"
      containerStyle={cardStyle}
    >
        <div className="grid gap-3 md:grid-cols-2">
          <div>
            <SelectInput
              name="barcodeType"
              label="Turi"
              value={controller.barcodeType}
              onValueChange={(value) => {
                void controller.setBarcodeType(value);
              }}
              options={[
                { value: 'book_barcode', label: 'Tovar shtrixkod' },
                { value: 'no_barcode', label: "Shtrixkod yo'q" },
              ]}
            />
          </div>
          <div>
            <Input
              name="barcode"
              label="Shtrixkod"
              required
              value={controller.barcode}
              readOnly={controller.barcodeType === 'no_barcode'}
              inputMode="numeric"
              pattern="[0-9]{13}"
              maxLength={13}
              onChange={(event) =>
                controller.setBarcode(
                  event.target.value.replace(/\D/g, '').slice(0, 13),
                )
              }
              className="w-full"
            />
          </div>
        </div>
    </SectionContainer>
  );
}
