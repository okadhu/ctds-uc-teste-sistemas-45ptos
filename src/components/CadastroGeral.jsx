import React, { useState } from 'react';

const CadastroGeral = () => {
  const [nome, setNome ] = useState('');
  const [email, setEmail ] = useState('');
  const [senha, setSenha] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [mensagemS, setMensagemS] = useState('');
  const [mensagemN, setMensagemN] = useState('');
  const [mensagemE, setMensagemE] = useState('');
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!nome && !email && !senha){
        setMensagem("Preencha todos os campos")
        return;
    }  
    if (!nome) {
      setMensagemN('Por favor, preencha o nome.');
      return;
    }
    if (nome.length <= 1){
        setMensagemN('Nome muito curto')
        return;
        
    }
    if (!email || !email.includes('@')) {
      setMensagemE('Por favor, informe um e-mail válido.');
      return;
    }
    if (!email || !email.includes('.')) {
        setMensagemE('Por favor, informe um e-mail válido.');
        return;
      }
    if (senha.length < 6) {
      setMensagemS('A senha deve ter pelo menos 6 caracteres.');
      return;
    }
    if (email.length > 100){
        setMensagemE('O email deve conter menos que 100 caracteres')
        return;
    }
    if (nome.length > 100){
        setMensagemN('O nome deve conter menos que 100 caracteres')
        return;
        
    }

    if (!email || !email.includes('.')) {
        setMensagemE('Por favor, informe um e-mail válido.');
        return;
    }
    setMensagem('Cadastro realizado com sucesso!');
    setNome('');
    setEmail('');
    setSenha('');
    setMensagemE('');
    setMensagemN('');
    setMensagemS('');
  };

  return (
    <div style={{ maxWidth: '400px', margin: '0 auto' }}>
      <h2>Cadastro de Usuário</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Nome:</label>
          <input
            type="text"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            placeholder="Digite seu nome"
          />
          {mensagemN && <p>{mensagemN}</p>}
        </div>
        
        <div>
          <label>E-mail:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Digite seu e-mail"
          />
            {mensagemE && <p>{mensagemE}</p>}
        </div>
      

        <div>
          <label>Senha:</label>
          <input
            type="password"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            placeholder="Digite sua senha"
          />
        {mensagemS && <p>{mensagemS}</p>}
        </div>


        <button type="submit">Cadastrar</button>
      </form>

      {mensagem && <p>{mensagem}</p>}
    </div>
  );
};

export default CadastroGeral;