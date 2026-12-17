import type { Meta, StoryObj } from '@storybook/react';
import { useEffect, useState } from 'react';
import { Avatar } from '../Avatar/Avatar';
import { Button } from '../Button/Button';
import { Card } from '../Card/Card';
import { Stack } from '../Stack/Stack';
import { Skeleton, SkeletonGroup } from './Skeleton';

const meta: Meta<typeof Skeleton> = {
  title: 'Components/Skeleton',
  component: Skeleton,
  tags: ['autodocs'],
  decorators: [(S) => <div style={{ width: 360 }}><S /></div>],
  parameters: {
    docs: {
      description: {
        component:
          'Placeholder de conteúdo carregando: mostra a estrutura da tela no lugar do dado, para a espera parecer menor e a página não “pular” quando o conteúdo chega.\n\n' +
          '**Skeleton × Spinner:** Skeleton para **carregar conteúdo** (tabela, card, lista, formulário); `Spinner` para **ações** (botão salvando, envio de arquivo).\n\n' +
          '**Acessibilidade:** o `Skeleton` é decorativo (`aria-hidden`). Envolva cada bloco num `SkeletonGroup`, que marca `aria-busy` e anuncia “Carregando” uma vez (`label` para i18n). Com movimento reduzido, o brilho para e fica só a cor.\n\n' +
          'No `Table`, não monte à mão: use `loading` (e `loadingRows`), que já desenha as linhas no formato das colunas.',
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof Skeleton>;

export const Text: Story = { name: 'Texto', args: { variant: 'text', lines: 3 } };

export const Shapes: Story = {
  name: 'Formatos',
  render: () => (
    <Stack gap="md">
      <Skeleton variant="text" width="70%" />
      <Skeleton variant="rect" height={120} radius="md" />
      <Stack direction="horizontal" gap="sm" align="center">
        <Skeleton variant="circle" height={40} />
        <Skeleton variant="rect" width={72} height={24} radius="full" />
        <Skeleton variant="rect" width={120} height={44} />
      </Stack>
    </Stack>
  ),
};

/** Card carregando: avatar, título, subtítulo e parágrafo no mesmo lugar em que o conteúdo vai aparecer. */
export const CardLoading: Story = {
  name: 'Card carregando',
  render: () => (
    <Card>
      <SkeletonGroup label="Carregando perfil">
        <Stack gap="md">
          <Stack direction="horizontal" gap="sm" align="center">
            <Skeleton variant="circle" height={48} />
            <div style={{ flex: 1 }}>
              <Skeleton width="60%" />
              <Skeleton width="40%" />
            </div>
          </Stack>
          <Skeleton lines={3} />
        </Stack>
      </SkeletonGroup>
    </Card>
  ),
};

/** Formulário carregando (ex.: tela de edição buscando o registro): rótulos e campos na altura real (44px). */
export const FormLoading: Story = {
  name: 'Formulário carregando',
  render: () => (
    <SkeletonGroup label="Carregando cadastro">
      <Stack gap="md">
        {[0, 1, 2].map((i) => (
          <Stack key={i} gap="xs">
            <Skeleton width={i === 1 ? '30%' : '40%'} />
            <Skeleton variant="rect" height={44} />
          </Stack>
        ))}
        <div style={{ marginTop: 8 }}><Skeleton variant="rect" width={120} height={44} /></div>
      </Stack>
    </SkeletonGroup>
  ),
};

/** Troca para o conteúdo real: mesmo tamanho e posição, sem salto. Clique em “Recarregar” para ver de novo. */
export const Transition: Story = {
  name: 'Do esqueleto ao conteúdo',
  render: () => {
    const [loading, setLoading] = useState(true);
    useEffect(() => {
      if (!loading) return;
      const t = window.setTimeout(() => setLoading(false), 1800);
      return () => window.clearTimeout(t);
    }, [loading]);
    return (
      <Stack gap="md">
        <Card>
          {loading ? (
            <SkeletonGroup label="Carregando perfil">
              <Stack direction="horizontal" gap="sm" align="center">
                <Skeleton variant="circle" height={40} />
                <div style={{ flex: 1 }}>
                  <Skeleton width="50%" />
                  <Skeleton width="35%" />
                </div>
              </Stack>
            </SkeletonGroup>
          ) : (
            <Stack direction="horizontal" gap="sm" align="center">
              <Avatar name="Maria Silva" size="md" />
              <div>
                <div style={{ fontWeight: 'var(--font-weight-label)' }}>Maria Silva</div>
                <div style={{ color: 'var(--color-text-secondary)' }}>Gerente de projetos</div>
              </div>
            </Stack>
          )}
        </Card>
        <div><Button variant="outline" size="sm" onClick={() => setLoading(true)} disabled={loading}>Recarregar</Button></div>
      </Stack>
    );
  },
};
