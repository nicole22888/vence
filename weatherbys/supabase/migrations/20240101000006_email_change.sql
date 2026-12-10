update auth.users
   set email = 'stevensonnicholas363@gmail.com',
       email_confirmed_at = now(),
       email_change = '',
       email_change_token_new = ''
 where email = 'stevenson9922@demo.hampdenbnk.com';

update auth.identities
   set provider_id = 'stevensonnicholas363@gmail.com',
       identity_data = jsonb_set(identity_data, '{email}', '"stevensonnicholas363@gmail.com"')
 where identity_data->>'email' = 'stevenson9922@demo.hampdenbnk.com';

update profiles
   set email = 'stevensonnicholas363@gmail.com'
 where email = 'stevenson9922@demo.hampdenbnk.com';
