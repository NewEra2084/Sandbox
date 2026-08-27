import type { FC } from "react"
import { Link } from "react-router"

type Props = {}

export const Header: FC<Props> = ({}) => {
  return (
    <header><Link to={"/Daily"}>Daily</Link></header>
  )
}