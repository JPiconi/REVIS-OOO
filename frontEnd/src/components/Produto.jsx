import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

import styles from "./Produto.module.css"

export default function Produto() {
  const navigate = useNavigate()
  const { id } = useParams() // Se existir Parametro de rota (id) é uma edição de produto!
  const [produto, setProduto] = useState({
    nome: "",
    descricao: "",
    categoria: "",
    valor: "",
    peso: "",
    validade: "",
    quantidade_minima: "",
    quantidade_atual: "",


    nome: produto.nome,
    fonte: produto.fonte,
    armazenamento: produto.armazenamento,
    processamento: produto.processamento,
    conectividade: produto.conectividade,
    portas: produto.portas,
    cor: produto.cor,
    material: produto.material,
    peso: produto.peso
  })

  useEffect(() => {
    if (id) {
      buscarProduto();
    }
  }, [id])

  async function buscarProduto() {
    try {
      const res = await axios.get(`http://localhost:8000/produto/${id}`)
      const produto = res.data

      const data = new Date(produto.validade);
      const dia = data.getDate().toString().padStart(2, '0')
      const mes = (data.getMonth() + 1).toString().padStart(2, '0')
      const ano = data.getFullYear();
      const dataFormatada = `${ano}-${mes}-${dia}`;



      setProduto(
        {
          nome: produto.nome,
          descricao: produto.descricao,
          categoria: produto.categoria,
          valor: produto.valor,
          peso: produto.peso,
          validade: dataFormatada,
          quantidade_minima: produto.quantidade_minima,
          quantidade_atual: produto.quantidade_atual,
        }
      )
    } catch (error) {
      console.log(error)
    }
  }

  async function salvarProduto(e) {
    e.preventDefault();

    try {
      if (id) {
        await axios.put(`http://localhost:8000/produto/${id}`, produto)
      } else {
        await axios.post(`http://localhost:8000/produto/novo`, produto)
      }
      navigate("/dashboard")
    } catch (error) {
      console.error("Error on saving: ", error)
    }
  }

  return (
    <div className={styles.container}>
      <h1>Product</h1>
      <form onSubmit={salvarProduto} >

        <label>Nome: </label>
        <input
          type="text"
          value={produto.nome}
          onChange={(e) => setProduto({ ...produto, nome: e.target.value })}
          required
        />

        <label>Descrição: </label>
        <textarea
          value={produto.descricao}
          onChange={(e) => setProduto({ ...produto, descricao: e.target.value })}
          required
        ></textarea>

        <label>Categoria: </label>
        <input
          type="text"
          value={produto.categoria}
          onChange={(e) => setProduto({ ...produto, categoria: e.target.value })}
          required
        />

        <label>Valor: </label>
        <input
          type="number"
          step="0.01"
          value={produto.valor}
          onChange={(e) => setProduto({ ...produto, valor: e.target.value })}
          required
        />

        <label>Peso:</label>
        <input
          type="number"
          step="0.01"
          value={produto.peso}
          onChange={(e) => setProduto({ ...produto, peso: e.target.value })}
          required
        />

        <label>Validade: </label>
        <input
          type="date"
          value={produto.validade}
          onChange={(e) => setProduto({ ...produto, validade: e.target.value })}
          required
        />

        <label>Quantidade Mínima: </label>
        <input
          type="number"
          min="0"
          value={produto.quantidade_minima}
          onChange={(e) => setProduto({ ...produto, quantidade_minima: e.target.value })}
          required
        />

        <label>Quantidade Atual: </label>
        <input
          type="number"
          min="00"
          value={produto.quantidade_atual}
          onChange={(e) => setProduto({ ...produto, quantidade_atual: e.target.value })}
          required
        />

        <button type="submit">Salvar</button>
      </form>
    </div>
  )
}
