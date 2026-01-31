import { useState, type ChangeEvent, type FormEvent } from 'react';
import { CustomButton, CustomInput, Typography } from '@ui/index';
import { useTranslation } from 'react-i18next';
import type { TUserState, TFormErrors } from '@modules/modal/components/submitForm/types/SubmitFormTypes';
import styles from './SubmitForm.module.scss';

export const SubmitForm = () => {
  const { t } = useTranslation();
    const [user, setUser] = useState<TUserState>({
        name: '',
        organization: '',
        phone: '',
        email: '',
    });

    const [errors, setErrors] = useState<TFormErrors>({});
    const [submitSuccess, setSubmitSuccess] = useState(false);

    const formValue = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    
        if (errors[name as keyof TFormErrors]) {
        setErrors(prev => ({ ...prev, [name]: undefined }));
        }
        setUser(prev => ({
        ...prev,
        [name]: value
        }));
    };
    
    const validateForm = (): boolean => {
        const newErrors: TFormErrors = {};
        
        if (!user.name.trim()) {
        newErrors.name = t('modalSub.nameEr');
        }
        
        if (!user.phone.trim()) {
        newErrors.phone = t('modalSub.numEr');
        } else if (!/^[\d\s()+-]{7,15}$/.test(user.phone)) {
        newErrors.phone = t('modalSub.erNum');
        }

        if (!user.organization.trim()) {
        newErrors.organization = t('modalSub.orgEr');
        }
        
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (event: FormEvent) => {
    event.preventDefault();

    const isValid = validateForm();
    if (!isValid) return;

    setSubmitSuccess(true);
    setUser({
      name: '',
      organization: '',
      phone: '',
      email: '',
    });
      setTimeout(() => setSubmitSuccess(false), 3000);
    };
    
    return(
      <div>
        <form onSubmit={handleSubmit}>
          <div className={styles.submitContainer}>
            <div className={styles.modalHeading}>
              <Typography
                variant='h5'
                weight='bold'
              >
                {t('modalSub.title')}
              </Typography>
              <Typography
                weight='regular'
                variant='body1'
              >
                {t('modalSub.subTitle')}
              </Typography>
            </div>
            
            <div className={styles.formFields}>
              <div className={styles.formGroup}>
                <label htmlFor='name'></label>
                <CustomInput 
                  id='name'
                  type='text'
                  placeholder={t('input.name')}
                  value={user.name}
                  onChange={formValue}
                />
                {errors.name && (
                  <div className={styles.errorMessage}>{errors.name}</div>
                )}             
              </div>
                
              <div className={styles.formGroup}>
                <label htmlFor='phone'></label>
                <CustomInput 
                  id='phone'
                  type='phone'
                  placeholder='+996'
                  value={user.phone}
                  onChange={formValue}
                /> 
                {errors.phone && (
                  <div className={styles.errorMessage}>{errors.phone}</div>
                )}
              </div>

              <div className={styles.formGroup}>
                <label htmlFor='organization'></label>
                <CustomInput 
                  id='organization'
                  type='text'
                  placeholder={t('input.app')}
                  value={user.organization}
                  onChange={formValue}
                />
                {errors.phone && (
                  <div className={styles.errorMessage}>{errors.organization}</div>
                )}
              </div>
                
            </div>
            
            <div className={styles.formActions}>
              <CustomButton
                actionType='submit'
                variant='primary' 
                disabled={submitSuccess}
              >
                <Typography 
                  variant='h6' 
                  weight='semibold' 
                  color='white'
                >
                  {submitSuccess ? t('modalSub.ok') : t('modalSub.title')}
                </Typography>
              </CustomButton>
            </div>
            
            {submitSuccess && (
              <div className={`${styles.successMessage} ${styles.fadeIn}`}>
                Заявка успешно отправлена!
              </div>
            )}

          </div>
        </form>
      </div>
    );
};