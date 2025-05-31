import { Container } from '@mui/material';
import { AppConfig } from '../model/AppData.interface';
import { SectionRenderer } from './SectionRenderer';

interface AppContentsProps {
  sections: AppConfig['sections'];
}

export const AppContents = ({ sections }: AppContentsProps) => {
  return (
    <Container maxWidth='lg' style={{ paddingTop: '30px' }}>
      {sections?.map((section, index) => (
        <SectionRenderer key={index} section={section} />
      ))}
    </Container>
  );
};
