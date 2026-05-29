import * as React from 'react';
import {
  FormGroup,
  Flex,
  FlexItem,
  Content,
  FormSection,
  Card,
  CardHeader,
  CardTitle,
} from '@patternfly/react-core';
import { FormikValues, useFormikContext } from 'formik';
import * as _ from 'lodash';
import { useTranslation } from 'react-i18next';

import GithubSection from './GithubSection';
import WebhookSection from './WebhookSection';
import {
  ConfigMapKind,
  PacConfigurationTypes,
  RepositoryFormValues,
} from './types';

type ConfigTypeSectionProps = {
  pac: ConfigMapKind;
  formContextField?: string;
};

const ConfigTypeSection: React.FC<ConfigTypeSectionProps> = ({
  pac,
  formContextField,
}) => {
  const { values, setFieldValue } = useFormikContext<
    FormikValues & RepositoryFormValues
  >();
  const fieldPrefix = formContextField ? `${formContextField}.` : '';
  const { method } = _.get(values, formContextField) || values;
  const { t } = useTranslation('plugin__pipelines-console-plugin');

  return (
    <>
      <Content>
        {t(
          'A GitHub App is already set up for this cluster. To use it, install the GitHub app on your personal account or GitHub organization.',
        )}
      </Content>
      <FormSection className="pf-v6-u-mt-0">
        <FormGroup fieldId="method">
          <Flex>
            <FlexItem span={3}>
              <Card
                data-test="github"
                isClickable
                isSelectable
                isSelected={method === PacConfigurationTypes.GITHUB}
              >
                <CardHeader
                  selectableActions={{
                    onClickAction: () =>
                      setFieldValue(
                        `${fieldPrefix}method`,
                        PacConfigurationTypes.GITHUB,
                      ),
                    selectableActionAriaLabel: t('Use GitHub App'),
                  }}
                >
                  <CardTitle>{t('Use GitHub App')}</CardTitle>
                </CardHeader>
              </Card>
            </FlexItem>
            <FlexItem span={3}>
              <Card
                data-test="webhook"
                isClickable
                isSelectable
                isSelected={method === PacConfigurationTypes.WEBHOOK}
              >
                <CardHeader
                  selectableActions={{
                    onClickAction: () =>
                      setFieldValue(
                        `${fieldPrefix}method`,
                        PacConfigurationTypes.WEBHOOK,
                      ),
                    selectableActionAriaLabel: t('Setup a webhook'),
                  }}
                >
                  <CardTitle>{t('Setup a webhook')}</CardTitle>
                </CardHeader>
              </Card>
            </FlexItem>
          </Flex>
        </FormGroup>
      </FormSection>
      {/* <FormSection fullWidth={method === PacConfigurationTypes.WEBHOOK || !fieldPrefix}> */}
      <FormSection>
        {method === PacConfigurationTypes.GITHUB && <GithubSection pac={pac} />}
        {method === PacConfigurationTypes.WEBHOOK && (
          <WebhookSection pac={pac} formContextField={formContextField} />
        )}
      </FormSection>
    </>
  );
};

export default ConfigTypeSection;
