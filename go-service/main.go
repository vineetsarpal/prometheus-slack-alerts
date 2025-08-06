package main

import (
	"fmt"
	"net/http"

	"github.com/prometheus/client_golang/prometheus/promhttp"
)

func helloHandler(w http.ResponseWriter, r *http.Request) {
	fmt.Fprintln(w, `{"message": "Hello from Go service!"}`)
}

func main() {
	http.HandleFunc("/", helloHandler)
	http.Handle("/metrics", promhttp.Handler())

	fmt.Println("Go service listening on port 8002")
	http.ListenAndServe(":8002", nil)
}
