import {
  AutocompleteInput,
  Input,
  SectionContainer,
  SelectInput,
} from '@frontend-nx2/ui';
import type { useProductsCreateController } from '../hooks/use-products-create-controller';

type Controller = ReturnType<typeof useProductsCreateController>;

type ProductsBaseInfoSectionProps = {
  controller: Controller;
  cardStyle: Record<string, string>;
};

export function ProductsBaseInfoSection({
  controller,
  cardStyle,
}: ProductsBaseInfoSectionProps) {
  return (
    <SectionContainer
      label="Asosiy ma'lumotlar"
      labelTone="muted"
      containerClassName="p-5"
      containerStyle={cardStyle}
    >
        <div className="grid gap-3 md:grid-cols-2">
          <div className="md:col-span-2">
            <Input
              name="name"
              label="Tovar nomi"
              required
              value={controller.name}
              onChange={(event) => controller.setName(event.target.value)}
              className="w-full"
            />
          </div>

          <AutocompleteInput
            name="mainCategoryName"
            label="Kategoriya"
            required
            errorText={controller.mainCategoryError}
            value={controller.mainCategoryName}
            onChange={(nextValue) => {
              controller.setMainCategoryName(nextValue);
              const exact = controller.categoryOptions.find(
                (item) =>
                  item.name.toLowerCase() === nextValue.trim().toLowerCase(),
              );
              controller.setMainCategoryId(exact?.id ?? '');
            }}
            options={controller.filteredCategories.map((item) => ({
              value: item.id,
              label: item.name,
            }))}
            onOptionSelect={(option) => {
              controller.setMainCategoryId(option.value);
              controller.setMainCategoryName(option.label);
            }}
            className="w-full"
          />

          <div>
            <Input
              name="marking"
              label="Belgisi"
              value={controller.marking}
              onChange={(event) => controller.setMarking(event.target.value)}
              className="w-full"
            />
          </div>
          <div>
            <SelectInput
              name="unit"
              label="O'lchov birligi"
              required
              value={controller.unit}
              onValueChange={(value) =>
                controller.setUnit(
                  value as 'gram' | 'dona' | 'qadoq',
                )
              }
              options={[
                { value: 'gram', label: 'Gram' },
                { value: 'dona', label: 'Dona' },
                { value: 'qadoq', label: 'Qadoq' },
              ]}
            />
          </div>
          <div>
            <Input
              name="warningQuantity"
              label="Eng kam miqdor"
              value={controller.warningQuantity}
              onChange={(event) =>
                controller.setWarningQuantity(
                  event.target.value.replace(/\D/g, '').slice(0, 9),
                )
              }
              inputMode="numeric"
              className="w-full"
            />
          </div>
          <div className="md:col-span-2">
          <AutocompleteInput
            name="publisherName"
            label="Ishlab chiqarilgan joyi"
            required
            errorText={controller.publisherError}
            value={controller.publisherName}
              onChange={(nextValue) => {
                controller.setPublisherName(nextValue);
              }}
              options={controller.filteredPublishers.map((item) => ({
                value: item.id,
                label: item.name,
              }))}
              onOptionSelect={(option) => {
                controller.setPublisherName(option.label);
              }}
              className="w-full"
            />
          </div>

          <div className="md:col-span-2">
            <Input
              name="productName"
              label="Maxsulot nomi"
              readOnly
              value={controller.autoProductName}
              className="w-full"
            />
          </div>
        </div>
    </SectionContainer>
  );
}
